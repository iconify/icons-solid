import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/g/gvtu8brcf.css';
import '../../css/z/zvpy_2h-p.css';
import '../../css/y/yayr2ec3x.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="gvtu8brcf"/><path class="zvpy_2h-p"/><path class="yayr2ec3x"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:bot-duo-solid"} {...others} />);
}

export default Component;
