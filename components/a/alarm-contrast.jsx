import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/y/yvep50bzk.css';
import '../../css/q/qn1ltab8e.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="yvep50bzk"/><path class="qn1ltab8e"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:alarm-contrast"} {...others} />);
}

export default Component;
