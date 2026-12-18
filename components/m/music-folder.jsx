import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/a/avzl98b-s.css';
import '../../css/d/d030qj38v.css';
import '../../css/c/cx0m0gbgo.css';
import '../../css/v/vnsop5_4w.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="avzl98b-s"/><path class="d030qj38v"/><path class="cx0m0gbgo"/><path class="vnsop5_4w"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:music-folder"} {...others} />);
}

export default Component;
