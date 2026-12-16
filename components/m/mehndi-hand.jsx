import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hw2k2bplc.css';
import '../../css/l/l5wjrq8uc.css';
import '../../css/h/htlo1syct.css';
import '../../css/p/p--ddabxi.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="hw2k2bplc wm-k"/><path class="l5wjrq8uc wm-a"/><path class="htlo1syct wm-a"/><path class="p--ddabxi wm-a"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-bauhaus:mehndi-hand"} {...others} />);
}

export default Component;
