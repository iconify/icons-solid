import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/a/a6iglpzow.css';
import '../../css/t/tloh6rb2d.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="a6iglpzow"/><path class="tloh6rb2d"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:download-bar-down-solid"} {...others} />);
}

export default Component;
