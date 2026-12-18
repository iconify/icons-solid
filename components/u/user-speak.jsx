import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/l/lpriekopo.css';
import '../../css/r/rkcu51avj.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="lpriekopo"/><path class="rkcu51avj"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:user-speak"} {...others} />);
}

export default Component;
