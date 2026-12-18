import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/g/g_e37wixe.css';
import '../../css/u/uc_8hzgxw.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="g_e37wixe"/><path class="uc_8hzgxw"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:chevron-big-down-contrast"} {...others} />);
}

export default Component;
