import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/tu404jbxe.css';
import '../../css/x/x818zibzz.css';
import '../../css/s/sgvdsmbdc.css';

const viewBox = {"width":640,"height":480};
const content = `<path class="tu404jbxe"/><path class="x818zibzz"/><path class="sgvdsmbdc"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"flag:tk-4x3"} {...others} />);
}

export default Component;
