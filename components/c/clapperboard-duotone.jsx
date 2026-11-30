import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/z/zg--k6bai.css';
import '../../css/p/pls-9jzhq.css';
import '../../css/t/tj8ahr5ix.css';
import '../../css/h/h5rnf2m9q.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="zg--k6bai"/><path class="pls-9jzhq"/><path class="tj8ahr5ix"/><path class="zg--k6bai"/><path class="pls-9jzhq"/><path class="h5rnf2m9q"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:clapperboard-duotone"} {...others} />);
}

export default Component;
