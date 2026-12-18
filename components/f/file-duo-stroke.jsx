import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/k/k1_6c24cg.css';
import '../../css/w/w2stslb4j.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="k1_6c24cg"/><path class="w2stslb4j"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:file-duo-stroke"} {...others} />);
}

export default Component;
