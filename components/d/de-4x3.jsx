import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/x/xrlyonb5e.css';
import '../../css/c/c8caqzgai.css';
import '../../css/l/l5vc6xb-k.css';

const viewBox = {"width":640,"height":480};
const content = `<path class="xrlyonb5e"/><path class="c8caqzgai"/><path class="l5vc6xb-k"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"flag:de-4x3"} {...others} />);
}

export default Component;
