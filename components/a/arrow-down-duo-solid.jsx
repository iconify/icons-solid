import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/l/lzy6ztb_v.css';
import '../../css/x/xy2-lfb7c.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="lzy6ztb_v"/><path class="xy2-lfb7c"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:arrow-down-duo-solid"} {...others} />);
}

export default Component;
