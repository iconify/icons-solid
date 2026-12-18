import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/z/z-a86b9uj.css';
import '../../css/x/xm113rw8d.css';
import '../../css/l/lylr-60ml.css';
import '../../css/q/qeiffabvh.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="z-a86b9uj"><path class="xm113rw8d"/><path class="lylr-60ml"/></g><path class="qeiffabvh"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:layout-grid-stack-left-duo-stroke"} {...others} />);
}

export default Component;
