import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/p/pdkkti-gn.css';
import '../../css/y/yxz1-5b4p.css';
import '../../css/x/x7xjjq43t.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="pdkkti-gn"/><path class="yxz1-5b4p"/><path class="x7xjjq43t"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:folders-filled"} {...others} />);
}

export default Component;
