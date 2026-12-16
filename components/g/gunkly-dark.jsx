import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/u/u106jx6hk.css';
import '../../css/s/skcl65ydi.css';

const viewBox = {"width":512,"height":512};
const content = `<path class="u106jx6hk"/><path class="skcl65ydi"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"selfhst:gunkly-dark"} {...others} />);
}

export default Component;
