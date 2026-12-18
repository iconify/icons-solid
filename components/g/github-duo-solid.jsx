import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/q/qu40oq-fn.css';
import '../../css/i/iqdelubee.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="qu40oq-fn"/><path class="iqdelubee"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:github-duo-solid"} {...others} />);
}

export default Component;
