import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/x/xt1hwfb6c.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="xt1hwfb6c"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:prescription-rx"} {...others} />);
}

export default Component;
