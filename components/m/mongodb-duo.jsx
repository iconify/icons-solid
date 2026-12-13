import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/f_2ln8bir.css';
import '../../css/d/dt0cm9dhy.css';
import '../../css/z/zy42fv8-i.css';
import '../../css/e/epue4uboj.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="f_2ln8bir secondary"/><g class="dt0cm9dhy primary"><path class="zy42fv8-i"/><path class="epue4uboj"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"iconaut:mongodb-duo"} {...others} />);
}

export default Component;
