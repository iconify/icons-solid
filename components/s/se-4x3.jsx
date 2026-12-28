import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/a/aw_qod65h.css';
import '../../css/s/sqc8azb4c.css';

const viewBox = {"width":640,"height":480};
const content = `<path class="aw_qod65h"/><path class="sqc8azb4c"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"flag:se-4x3"} {...others} />);
}

export default Component;
