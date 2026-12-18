import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/p/ps8rwsbaz.css';
import '../../css/s/scjet0b7u.css';
import '../../css/k/k228ikbcn.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="ps8rwsbaz"/><path class="scjet0b7u"/><path class="k228ikbcn"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:layout-grid-stack-up"} {...others} />);
}

export default Component;
