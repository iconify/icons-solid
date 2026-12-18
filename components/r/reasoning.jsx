import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/u/uofi0v9yo.css';
import '../../css/s/si_3j3yhf.css';
import '../../css/r/req5a35gz.css';
import '../../css/h/hd-mzrb2a.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="uofi0v9yo"/><circle class="si_3j3yhf"/><circle class="req5a35gz"/><path class="hd-mzrb2a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:reasoning"} {...others} />);
}

export default Component;
