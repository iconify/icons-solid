import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/q/qsc5b6jii.css';
import '../../css/s/s3zsbcbub.css';
import '../../css/h/hlgu3n9hr.css';
import '../../css/u/uza73kz-z.css';
import '../../css/e/e932jbcrv.css';
import '../../css/c/c3atadr_v.css';
import '../../css/f/faihofb4i.css';
import '../../css/j/jo7r3ue6d.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><defs><mask id="SVGUCagqd7b" width="36" height="36" x="-6" y="-6" maskUnits="userSpaceOnUse"><rect class="qsc5b6jii"/><path class="s3zsbcbub"/><path class="hlgu3n9hr"/></mask></defs><g mask="url(#SVGUCagqd7b)"><path class="uza73kz-z"/></g><g mask="url(#SVGUCagqd7b)"><path class="e932jbcrv"/></g><g mask="url(#SVGUCagqd7b)"><path class="c3atadr_v"/></g><path class="faihofb4i"/><path class="jo7r3ue6d"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:certificate"} {...others} />);
}

export default Component;
