import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/u/ukbt1ybyb.css';
import '../../css/n/nm5frk88e.css';
import '../../css/r/r3jo9bbwe.css';
import '../../css/p/pyfh-ogti.css';

const viewBox = {"width":640,"height":480};
const content = `<path class="ukbt1ybyb"/><path class="nm5frk88e"/><path class="r3jo9bbwe"/><path class="pyfh-ogti"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"flag:dj-4x3"} {...others} />);
}

export default Component;
