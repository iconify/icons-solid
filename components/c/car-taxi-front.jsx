import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/jngpfcc4u.css';
import '../../css/j/j9fptqb0t.css';
import '../../css/p/pkbrazphf.css';
import '../../css/x/x8a38414y.css';
import '../../css/h/htf-r-eht.css';
import '../../css/u/ukoaprbnm.css';
import '../../css/m/mnho2hb3e.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="jngpfcc4u"/><path class="j9fptqb0t"/><path class="pkbrazphf"/><path class="x8a38414y"/><path class="htf-r-eht"/><path class="ukoaprbnm"/><path class="mnho2hb3e"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:car-taxi-front"} {...others} />);
}

export default Component;
