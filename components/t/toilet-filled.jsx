import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/d/dly0etbxd.css';
import '../../css/p/ppd-ypb8q.css';
import '../../css/o/odnjp3bok.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="dly0etbxd"/><path class="ppd-ypb8q"/><path class="odnjp3bok"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:toilet-filled"} {...others} />);
}

export default Component;
