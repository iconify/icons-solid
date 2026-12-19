import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/x/xuh5ste6w.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="xuh5ste6w"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"tabler:muscle-bicep"} {...others} />);
}

export default Component;
