import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/p/plxweubdh.css';
import '../../css/b/bnl0odb_j.css';
import '../../css/k/k4_xizqxg.css';
import '../../css/w/w5bup0bfe.css';
import '../../css/x/x-3rj6bzm.css';
import '../../css/s/smo7m3mul.css';
import '../../css/t/t097ws1ko.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="plxweubdh"/><path class="bnl0odb_j"/><path class="k4_xizqxg"/><path class="w5bup0bfe"/><path class="x-3rj6bzm"/><path class="smo7m3mul"/><path class="t097ws1ko"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:perfume"} {...others} />);
}

export default Component;
