import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/o/oiyh6hbpf.css';
import '../../css/m/m3nn8oq8s.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="oiyh6hbpf"/><path class="m3nn8oq8s"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:medical-cross-duo-stroke"} {...others} />);
}

export default Component;
