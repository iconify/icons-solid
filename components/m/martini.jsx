import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/x/xn5eo9bqs.css';
import '../../css/k/kinb4t4jk.css';
import '../../css/g/ggyudyb0x.css';
import '../../css/j/ji16fyybj.css';
import '../../css/g/gkhx0gmuc.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="xn5eo9bqs"><path class="kinb4t4jk"/><path class="ggyudyb0x"/><path class="ji16fyybj"/><path class="gkhx0gmuc"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"matita:martini"} {...others} />);
}

export default Component;
