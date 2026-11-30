import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/v/v5q7swfuh.css';
import '../../css/z/ztj7o5b7q.css';
import '../../css/z/z9yeag60u.css';
import '../../css/g/gn-9kjb6t.css';
import '../../css/p/pb310x7ub.css';
import '../../css/s/sw3c80b8n.css';

const viewBox = {"width":16,"height":16};
const content = `<g class="ft5dv1b6b"><defs><mask id="SVGLstbVbMu" width="20" height="20" x="-2" y="-2" maskUnits="userSpaceOnUse"><rect class="v5q7swfuh"/><path class="ztj7o5b7q"/></mask></defs><g mask="url(#SVGLstbVbMu)"><path class="z9yeag60u"/></g><g mask="url(#SVGLstbVbMu)"><path class="gn-9kjb6t"/></g><g mask="url(#SVGLstbVbMu)"><path class="pb310x7ub"/></g><path class="sw3c80b8n"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-duotone:burger"} {...others} />);
}

export default Component;
