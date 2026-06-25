const http = require('http');

const mockAccounts = {
  "6145550101": {
    callerCandidates: { consumer: { xaccounts: [{
      currentBalance:"5200.00", amountDue:"250.00",
      dueDate:"2026-07-15", borrowerSSN:"1234",
      coBorrowerSSN:null, borrowerDOB:"1985-12-30",
      coBorrowerDOB:null, queueGroup:"CARE",
      queueName:"CARE-ALL_IB", bankruptcyChapter:null,
      chargeOff:"N", origSystem:"CLASS", agencyCode:null,
      prodType:"PersonalLoan", opModelProgram:"Standard",
      coDays:"0", eoccFlag:"N", borrowerName:"John Smith",
      coBorrowerName:null, state:"TX", zipcode:"75001",
      owningBranch:"Dallas-North", accountNumber:"LN-100234",
      applicationId:"APP-200456"
    }]}}
  },
  "6145550202": {
    callerCandidates: { consumer: { xaccounts: [
      { currentBalance:"12000.00", amountDue:"480.00",
        dueDate:"2026-07-10", borrowerSSN:"5678",
        coBorrowerSSN:null, borrowerDOB:"1990-06-15",
        coBorrowerDOB:null, queueGroup:"CARE",
        queueName:"CARE-ALL_IB", bankruptcyChapter:null,
        chargeOff:"N", origSystem:"CLASS", agencyCode:null,
        prodType:"PersonalLoan", opModelProgram:"Standard",
        coDays:"5", eoccFlag:"N", borrowerName:"Sarah Johnson",
        coBorrowerName:null, state:"FL", zipcode:"33101",
        owningBranch:"Miami-Central", accountNumber:"LN-300111",
        applicationId:"APP-400222" },
      { currentBalance:"3500.00", amountDue:"150.00",
        dueDate:"2026-07-20", borrowerSSN:"5678",
        coBorrowerSSN:null, borrowerDOB:"1990-06-15",
        coBorrowerDOB:null, queueGroup:"CARE",
        queueName:"CARE-ALL_IB", bankruptcyChapter:null,
        chargeOff:"N", origSystem:"CLASS", agencyCode:null,
        prodType:"PersonalLoan", opModelProgram:"Premium",
        coDays:"0", eoccFlag:"N", borrowerName:"Sarah Johnson",
        coBorrowerName:null, state:"FL", zipcode:"33101",
        owningBranch:"Miami-South", accountNumber:"LN-300222",
        applicationId:"APP-400333" }
    ]}}
  },
  "6145550303": {
    callerCandidates: { consumer: { xaccounts: [{
      currentBalance:"8750.00", amountDue:"320.00",
      dueDate:"2026-07-05", borrowerSSN:"9999",
      coBorrowerSSN:"1111", borrowerDOB:"1978-03-22",
      coBorrowerDOB:"1980-07-14", queueGroup:"CARE",
      queueName:"CARE-ALL_IB", bankruptcyChapter:null,
      chargeOff:"N", origSystem:"CLASS", agencyCode:null,
      prodType:"PersonalLoan", opModelProgram:"Standard",
      coDays:"0", eoccFlag:"N", borrowerName:"Michael Brown",
      coBorrowerName:"Lisa Brown", state:"CA", zipcode:"90001",
      owningBranch:"LA-Downtown", accountNumber:"LN-500999",
      applicationId:"APP-600888"
    }]}}
  },
  "6145550404": {
    callerCandidates: { consumer: { xaccounts: [{
      currentBalance:"4200.00", amountDue:"1260.00",
      dueDate:"2026-05-01", borrowerSSN:"3333",
      coBorrowerSSN:null, borrowerDOB:"1975-11-08",
      coBorrowerDOB:null, queueGroup:"COLLECTIONS",
      queueName:"COLLECTIONS_IB", bankruptcyChapter:null,
      chargeOff:"Y", origSystem:"CLASS", agencyCode:"AGC-77",
      prodType:"PersonalLoan", opModelProgram:"Collections",
      coDays:"90", eoccFlag:"N", borrowerName:"David Wilson",
      coBorrowerName:null, state:"NY", zipcode:"10001",
      owningBranch:"NYC-Midtown", accountNumber:"LN-700444",
      applicationId:"APP-800555"
    }]}}
  }
};

const server = http.createServer((req, res) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization, x-tenant-id');
  res.setHeader('Content-Type', 'application/json');

  if (req.method === 'OPTIONS') {
    res.writeHead(204);
    res.end();
    return;
  }

  if (req.url === '/health' && req.method === 'GET') {
    res.writeHead(200);
    res.end(JSON.stringify({
      status: 'OK',
      message: 'Mock AccountSummary API is running'
    }));
    return;
  }

  if (req.url === '/AccountSummary' && req.method === 'POST') {
    let body = '';
    req.on('data', chunk => { body += chunk.toString(); });
    req.on('end', () => {
      try {
        const payload = JSON.parse(body);
        const phoneNumber = payload.phoneNumber
          ? payload.phoneNumber.replace(/\D/g, '')
          : null;

        if (!phoneNumber) {
          res.writeHead(400);
          res.end(JSON.stringify({ error: 'phoneNumber is required' }));
          return;
        }

        const result = mockAccounts[phoneNumber] || {
          callerCandidates: { consumer: { xaccounts: [] } }
        };

        res.writeHead(200);
        res.end(JSON.stringify(result));

      } catch (e) {
        res.writeHead(400);
        res.end(JSON.stringify({ error: 'Invalid JSON body' }));
      }
    });
    return;
  }

  res.writeHead(404);
  res.end(JSON.stringify({ error: 'Not Found', path: req.url }));
});

const PORT = process.env.PORT || 3456;
server.listen(PORT, () => {
  console.log(`Mock OMF API running on port ${PORT}`);
});
