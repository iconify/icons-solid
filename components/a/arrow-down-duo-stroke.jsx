import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/r/rek90zbbt.css';
import '../../css/h/htb733bih.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="rek90zbbt"/><path class="htb733bih"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:arrow-down-duo-stroke"} {...others} />);
}

export default Component;
