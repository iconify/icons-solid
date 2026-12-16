import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/z/zrgj6oben.css';
import '../../css/n/npdtblb2y.css';
import '../../css/f/f0eyzikgv.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="wm-deco zrgj6oben"/><path class="npdtblb2y wm-deco"/><path class="f0eyzikgv wm-deco"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-skeuo:signal-zero"} {...others} />);
}

export default Component;
