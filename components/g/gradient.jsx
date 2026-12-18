import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/j/jgjjp7t-j.css';
import '../../css/x/xg__xqb3x.css';
import '../../css/m/m6qu_7ajr.css';
import '../../css/m/mxutqhg0x.css';
import '../../css/n/nj279sb-b.css';
import '../../css/i/i40wkxb5w.css';
import '../../css/c/cg4mxub7l.css';
import '../../css/h/hzts-rb0q.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="jgjjp7t-j"/><line x1="8" x2="8" y1="3" y2="21"/><circle class="xg__xqb3x"/><circle class="m6qu_7ajr"/><circle class="mxutqhg0x"/><circle class="nj279sb-b"/><circle class="i40wkxb5w"/><circle class="cg4mxub7l"/><circle class="hzts-rb0q"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:gradient"} {...others} />);
}

export default Component;
