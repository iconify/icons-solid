import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/p/pizvazb9t.css';
import '../../css/r/ru7br-bng.css';
import '../../css/e/epxsaqbmt.css';
import '../../css/g/gpz7hmiqf.css';
import '../../css/k/k44mzlbok.css';
import '../../css/o/ofmc_9c3n.css';
import '../../css/w/wps8nzbxt.css';
import '../../css/f/f8ouqdmwx.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="pizvazb9t"/><path class="ru7br-bng"/><path class="epxsaqbmt"/><path class="gpz7hmiqf"/></g><path class="k44mzlbok"/><path class="ofmc_9c3n"/><path class="wps8nzbxt"/><path class="f8ouqdmwx"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:message-programming-duotone"} {...others} />);
}

export default Component;
