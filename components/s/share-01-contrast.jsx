import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/g/g-0j8ob4v.css';
import '../../css/f/fkhxfhbay.css';
import '../../css/k/kk7srez0l.css';
import '../../css/w/wyuhhrbfk.css';
import '../../css/m/mszmwgfnn.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="g-0j8ob4v"><path class="fkhxfhbay"/><path class="kk7srez0l"/><path class="wyuhhrbfk"/></g><path class="mszmwgfnn"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:share-01-contrast"} {...others} />);
}

export default Component;
