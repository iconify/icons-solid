import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/y/y2_x1o0-f.css';
import '../../css/d/dt0cm9dhy.css';
import '../../css/c/c8rme2bix.css';
import '../../css/c/c4br7mb6u.css';
import '../../css/l/l068d_nnf.css';
import '../../css/m/mn6pmcpio.css';
import '../../css/n/n20t-cuan.css';
import '../../css/n/n_vz66s5w.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="secondary y2_x1o0-f"/><g class="dt0cm9dhy primary"><path class="c8rme2bix"/><path class="c4br7mb6u"/><path class="l068d_nnf"/><path class="mn6pmcpio"/><path class="n20t-cuan"/><path class="n_vz66s5w"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"iconaut:file-stack-share-duo"} {...others} />);
}

export default Component;
