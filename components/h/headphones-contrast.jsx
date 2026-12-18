import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/z/zr9vd4-ii.css';
import '../../css/p/pq2nr7sve.css';
import '../../css/q/q8bpkdb1z.css';
import '../../css/z/zwzmvub8u.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="zr9vd4-ii"><path class="pq2nr7sve"/><path class="q8bpkdb1z"/></g><path class="zwzmvub8u"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:headphones-contrast"} {...others} />);
}

export default Component;
