import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/f/fl4drorhj.css';
import '../../css/s/sc9p-0bbb.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="fl4drorhj"/><path class="sc9p-0bbb"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:facemask"} {...others} />);
}

export default Component;
