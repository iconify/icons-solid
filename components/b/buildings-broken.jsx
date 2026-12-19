import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/j7fmnlb4r.css';
import '../../css/c/cd8oycbeq.css';
import '../../css/j/jw4yb-ozg.css';
import '../../css/d/d6859lsho.css';
import '../../css/x/xl3rbkmty.css';
import '../../css/u/uanwmlbzq.css';
import '../../css/p/pf2qedc-m.css';
import '../../css/i/iwtk2nijo.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="j7fmnlb4r"><path class="cd8oycbeq"/><path class="jw4yb-ozg"/><path class="d6859lsho"/><path class="xl3rbkmty"/><path class="uanwmlbzq"/><path class="pf2qedc-m"/><path class="iwtk2nijo"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:buildings-broken"} {...others} />);
}

export default Component;
