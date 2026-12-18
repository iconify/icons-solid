import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/fetjonh-p.css';
import '../../css/c/cxhpglb_b.css';
import '../../css/l/l7jqx6b_e.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="fetjonh-p"/><path class="cxhpglb_b"/><path class="l7jqx6b_e"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:headphones-duo-solid"} {...others} />);
}

export default Component;
