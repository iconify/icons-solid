import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/h-f1i3fzp.css';
import '../../css/x/xv_igrbuy.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="h-f1i3fzp"/><path class="xv_igrbuy"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:bot-contrast"} {...others} />);
}

export default Component;
