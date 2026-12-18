import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/n/nsllv48lk.css';
import '../../css/m/mc5hajjvc.css';
import '../../css/h/hhfolg36z.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="nsllv48lk"/><path class="mc5hajjvc"/><path class="hhfolg36z"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:heart-remove"} {...others} />);
}

export default Component;
