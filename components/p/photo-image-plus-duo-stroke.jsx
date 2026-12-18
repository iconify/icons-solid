import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hu7nugbad.css';
import '../../css/n/nhkuhvizk.css';
import '../../css/k/kuqojuhvb.css';
import '../../css/k/k-auuuq0o.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="hu7nugbad"/><path class="nhkuhvizk"/><path clip-rule="evenodd" class="kuqojuhvb"/><path clip-rule="evenodd" class="k-auuuq0o"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:photo-image-plus-duo-stroke"} {...others} />);
}

export default Component;
