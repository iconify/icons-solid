import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/k/kx8zws_hx.css';
import '../../css/d/djlkcqb0v.css';

const viewBox = {"width":512,"height":512};
const content = `<path class="kx8zws_hx"/><path class="djlkcqb0v"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"selfhst:komprise-dark"} {...others} />);
}

export default Component;
