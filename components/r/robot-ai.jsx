import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/z/zau2xuxme.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="zau2xuxme"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"tabler:robot-ai"} {...others} />);
}

export default Component;
