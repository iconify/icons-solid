import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/e/eeroap8jh.css';
import '../../css/m/mcckjpb3u.css';
import '../../css/s/s-khgbbey.css';
import '../../css/n/npzcc4rkz.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="eeroap8jh"/><path class="mcckjpb3u"/><path class="s-khgbbey"/><path class="npzcc4rkz"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:ampersands-duotone"} {...others} />);
}

export default Component;
