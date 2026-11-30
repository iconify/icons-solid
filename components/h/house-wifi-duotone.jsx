import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/q/qc-qo0m-p.css';
import '../../css/j/jkrwni91h.css';
import '../../css/k/kyegy4w7z.css';
import '../../css/z/zj7k2wm3l.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="qc-qo0m-p"/><path class="jkrwni91h"/><path class="kyegy4w7z"/><path class="qc-qo0m-p"/><path class="zj7k2wm3l"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:house-wifi-duotone"} {...others} />);
}

export default Component;
