import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/u/udsx6-bki.css';
import '../../css/e/ekgzxrzug.css';
import '../../css/c/c-v4unb4j.css';
import '../../css/c/ciudjhlwx.css';

const viewBox = {"width":512,"height":512};
const content = `<path class="udsx6-bki"/><path class="ekgzxrzug"/><path class="c-v4unb4j"/><path class="ciudjhlwx"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"flag:st-1x1"} {...others} />);
}

export default Component;
