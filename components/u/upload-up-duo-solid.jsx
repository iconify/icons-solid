import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/o/oqwyklzwa.css';
import '../../css/h/h0ay_kr-z.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="oqwyklzwa"/><path class="h0ay_kr-z"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:upload-up-duo-solid"} {...others} />);
}

export default Component;
