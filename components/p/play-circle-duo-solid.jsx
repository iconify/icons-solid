import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/k/k3c2-zbjm.css';
import '../../css/y/ycuvc3x1w.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="k3c2-zbjm"/><path clip-rule="evenodd" class="ycuvc3x1w"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:play-circle-duo-solid"} {...others} />);
}

export default Component;
