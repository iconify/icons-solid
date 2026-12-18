import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/g/gpigsit-x.css';
import '../../css/x/xizug4jek.css';
import '../../css/x/xcnhm9b7a.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="gpigsit-x"/><path class="xizug4jek"/><path class="xcnhm9b7a"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:headphones-duo-stroke"} {...others} />);
}

export default Component;
