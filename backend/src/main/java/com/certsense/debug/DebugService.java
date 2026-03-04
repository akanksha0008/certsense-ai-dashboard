package com.certsense.debug;

import com.certsense.debug.dto.DebugRequest;
import com.certsense.debug.dto.DebugResponse;

public interface DebugService {

    DebugResponse analyze(DebugRequest request);
}

