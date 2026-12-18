import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/w/we8s-ldoq.css';
import '../../css/v/v9po4wj4z.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="we8s-ldoq"/><path class="v9po4wj4z"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:thumb-reaction-like-duo-stroke"} {...others} />);
}

export default Component;
