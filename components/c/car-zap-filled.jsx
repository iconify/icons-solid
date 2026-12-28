import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/y/y17_43bfg.css';
import '../../css/e/e3s-pcbpm.css';

const viewBox = {"width":24,"height":24};
const content = `<path clip-rule="evenodd" class="y17_43bfg"/><path class="e3s-pcbpm"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"lucide-extended:car-zap-filled"} {...others} />);
}

export default Component;
