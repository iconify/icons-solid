import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/w/wi0bq-b9f.css';
import '../../css/a/ab8yhlbom.css';
import '../../css/c/ch6ug22sh.css';
import '../../css/i/idqf1bcwg.css';
import '../../css/w/w5wklvzta.css';
import '../../css/u/ug1jj5brs.css';
import '../../css/f/fldokbcgn.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="wi0bq-b9f"/><path class="ab8yhlbom"/><g clip-rule="evenodd" class="ch6ug22sh"><path class="idqf1bcwg"/><path class="w5wklvzta"/></g><path class="ug1jj5brs"/><path class="fldokbcgn"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:card-coin-bulk"} {...others} />);
}

export default Component;
