import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/o/ovfmrybew.css';
import '../../css/w/wqnbhnvgz.css';
import '../../css/p/pu9-4sbeo.css';
import '../../css/h/hd12xi9nq.css';
import '../../css/g/gffv36b3q.css';
import '../../css/i/iorjzyoth.css';

const viewBox = {"width":512,"height":512};
const content = `<path class="ovfmrybew"/><path class="wqnbhnvgz"/><path class="pu9-4sbeo"/><path class="hd12xi9nq"/><circle class="gffv36b3q"/><path class="iorjzyoth"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"flag:bi-1x1"} {...others} />);
}

export default Component;
