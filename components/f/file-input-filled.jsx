import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hcx2h9bdz.css';
import '../../css/x/x-fnnlbcj.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="hcx2h9bdz"/><path class="x-fnnlbcj"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"lucide-extended:file-input-filled"} {...others} />);
}

export default Component;
