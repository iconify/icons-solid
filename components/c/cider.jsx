import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/thictv51m.css';
import '../../css/l/lweiywb4e.css';
import '../../css/i/if9ytvyof.css';

const viewBox = {"width":380,"height":380};
const content = `<circle class="thictv51m"/><circle class="lweiywb4e"/><path class="if9ytvyof"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"thesvg-color:cider"} {...others} />);
}

export default Component;
