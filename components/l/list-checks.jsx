import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/p/p1-1-sbrr.css';
import '../../css/r/rdypob2rw.css';
import '../../css/a/ab5q-0bag.css';
import '../../css/g/g7zl5n10j.css';
import '../../css/m/mysd3mbpd.css';
import '../../css/h/huvkfabzu.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="p1-1-sbrr"/><path class="rdypob2rw"/><path class="ab5q-0bag"/><path class="g7zl5n10j"/><path class="mysd3mbpd"/><path class="huvkfabzu"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:list-checks"} {...others} />);
}

export default Component;
